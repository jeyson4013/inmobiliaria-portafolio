package co.inmobiliaria.shared.api;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.TypeMismatchException;
import org.springframework.context.MessageSourceResolvable;
import org.springframework.core.MethodParameter;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.FieldError;
import org.springframework.validation.method.ParameterValidationResult;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

import tools.jackson.databind.DatabindException;
import tools.jackson.databind.exc.UnrecognizedPropertyException;

/**
 * Único punto de traducción de errores a HTTP (RFC 9457, {@code application/problem+json}).
 *
 * <p>Contrato con el frontend ({@code httpClient.ts}): validación = <b>422</b> con
 * {@code field_errors: { campo: [mensajes] }} en snake_case. Spring responde 400 por defecto; aquí se cambia.
 * Los mensajes son genéricos y en español: nunca trazas, SQL ni datos personales.
 */
@RestControllerAdvice
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);
    private static final HttpStatusCode UNPROCESSABLE = HttpStatusCode.valueOf(422);

    // ---- 422: validación ---------------------------------------------------------------------

    /** {@code @Valid @RequestBody}: errores de Bean Validation en el cuerpo. */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        Map<String, List<String>> errors = new LinkedHashMap<>();
        for (FieldError error : ex.getBindingResult().getFieldErrors()) {
            add(errors, toSnakeCase(error.getField()), error.getDefaultMessage());
        }
        ex.getBindingResult().getGlobalErrors().forEach(error -> add(errors, "_body", error.getDefaultMessage()));
        return validation(errors);
    }

    /** Restricciones en {@code @RequestParam} / {@code @PathVariable} (por ejemplo {@code @Min(1) page}). */
    @Override
    protected ResponseEntity<Object> handleHandlerMethodValidationException(
            HandlerMethodValidationException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        Map<String, List<String>> errors = new LinkedHashMap<>();
        for (ParameterValidationResult result : ex.getParameterValidationResults()) {
            String name = parameterName(result.getMethodParameter());
            for (MessageSourceResolvable error : result.getResolvableErrors()) {
                add(errors, name, error.getDefaultMessage());
            }
        }
        return validation(errors);
    }

    /** Un parámetro con un valor que no se puede convertir (por ejemplo {@code operation=permuta}). */
    @Override
    protected ResponseEntity<Object> handleTypeMismatch(
            TypeMismatchException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        String name = ex instanceof MethodArgumentTypeMismatchException mismatch ? mismatch.getName() : ex.getPropertyName();
        return validation(Map.of(name == null ? "_param" : name, List.of("Valor no válido")));
    }

    /** JSON mal formado, campos desconocidos (por ejemplo enviar {@code role}) o tipos incorrectos. */
    @Override
    protected ResponseEntity<Object> handleHttpMessageNotReadable(
            HttpMessageNotReadableException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        Throwable cause = ex.getMostSpecificCause();
        if (cause instanceof UnrecognizedPropertyException unknown) {
            return validation(Map.of(unknown.getPropertyName(), List.of("Campo no permitido")));
        }
        if (cause instanceof DatabindException) {
            return validation(Map.of());
        }
        return problem(HttpStatus.BAD_REQUEST, "Solicitud no válida", "El cuerpo de la solicitud no es un JSON válido.");
    }

    @ExceptionHandler(FieldValidationException.class)
    ResponseEntity<Object> handleFieldValidation(FieldValidationException ex) {
        return validation(ex.fieldErrors());
    }

    // ---- Otros errores de negocio ------------------------------------------------------------

    @ExceptionHandler(NotFoundException.class)
    ResponseEntity<Object> handleNotFound(NotFoundException ex) {
        return problem(HttpStatus.NOT_FOUND, "No encontrado", ex.getMessage());
    }

    /** Una restricción de la base de datos rechazó el cambio (UNIQUE, FK, CHECK). */
    @ExceptionHandler(DataIntegrityViolationException.class)
    ResponseEntity<Object> handleConflict(DataIntegrityViolationException ex) {
        // El mensaje de PostgreSQL puede incluir valores enviados por el usuario: no se registra.
        log.warn("Conflicto de integridad de datos: {}", ex.getClass().getSimpleName());
        return problem(HttpStatus.CONFLICT, "Conflicto",
                "La información entra en conflicto con un registro existente.");
    }

    @ExceptionHandler(Exception.class)
    ResponseEntity<Object> handleUnexpected(Exception ex) {
        log.error("Error inesperado procesando la solicitud", ex);
        return problem(HttpStatus.INTERNAL_SERVER_ERROR, "Error interno",
                "Tuvimos un problema. Inténtalo en unos minutos.");
    }

    // ---- Utilidades --------------------------------------------------------------------------

    private static ResponseEntity<Object> validation(Map<String, List<String>> fieldErrors) {
        ProblemDetail body = ProblemDetail.forStatusAndDetail(UNPROCESSABLE, "Revisa los datos ingresados.");
        body.setTitle("Datos no válidos");
        body.setProperty("field_errors", fieldErrors);
        return ResponseEntity.status(UNPROCESSABLE).contentType(MediaType.APPLICATION_PROBLEM_JSON).body(body);
    }

    private static ResponseEntity<Object> problem(HttpStatus status, String title, String detail) {
        ProblemDetail body = ProblemDetail.forStatusAndDetail(status, detail);
        body.setTitle(title);
        return ResponseEntity.status(status).contentType(MediaType.APPLICATION_PROBLEM_JSON).body(body);
    }

    private static void add(Map<String, List<String>> errors, String field, String message) {
        errors.computeIfAbsent(field, key -> new ArrayList<>()).add(message == null ? "Valor no válido" : message);
    }

    /** Nombre público del parámetro: el de {@code @RequestParam(name = ...)} si existe (ya en snake_case). */
    private static String parameterName(MethodParameter parameter) {
        RequestParam requestParam = parameter.getParameterAnnotation(RequestParam.class);
        if (requestParam != null) {
            if (!requestParam.name().isEmpty()) {
                return requestParam.name();
            }
            if (!requestParam.value().isEmpty()) {
                return requestParam.value();
            }
        }
        PathVariable pathVariable = parameter.getParameterAnnotation(PathVariable.class);
        if (pathVariable != null && !pathVariable.name().isEmpty()) {
            return pathVariable.name();
        }
        String name = parameter.getParameterName();
        return name == null ? "_param" : toSnakeCase(name);
    }

    /** {@code fullName} → {@code full_name}; {@code areaM2} → {@code area_m2}. */
    static String toSnakeCase(String name) {
        return name.replaceAll("([a-z0-9])([A-Z])", "$1_$2").toLowerCase(Locale.ROOT);
    }
}
