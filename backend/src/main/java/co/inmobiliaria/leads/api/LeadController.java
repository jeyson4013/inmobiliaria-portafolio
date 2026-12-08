package co.inmobiliaria.leads.api;

import co.inmobiliaria.leads.application.CreateLeadRequest;
import co.inmobiliaria.leads.application.LeadCreatedResponse;
import co.inmobiliaria.leads.application.LeadService;
import co.inmobiliaria.shared.api.ApiPaths;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Recepción de interesados. El límite de 5 por hora por IP se agrega en la Fase 2 (rate limiting). */
@RestController
@RequestMapping(ApiPaths.V1 + "/leads")
@Tag(name = "Leads", description = "Contacto de interesados")
public class LeadController {

    private final LeadService service;

    public LeadController(LeadService service) {
        this.service = service;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Registrar un interesado", description = "Requiere autorización de tratamiento de datos (Ley 1581).")
    @ApiResponse(responseCode = "201", description = "Lead registrado")
    @ApiResponse(responseCode = "422", description = "Datos no válidos (detalle en field_errors)")
    public LeadCreatedResponse create(@Valid @RequestBody CreateLeadRequest request) {
        return service.create(request);
    }
}
