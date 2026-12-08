package co.inmobiliaria.properties.api;

import java.util.List;

import co.inmobiliaria.properties.application.PropertyQueryService;
import co.inmobiliaria.properties.application.PropertyResponse;
import co.inmobiliaria.properties.application.PropertySearchCriteria;
import co.inmobiliaria.properties.domain.Commune;
import co.inmobiliaria.properties.domain.OperationType;
import co.inmobiliaria.properties.domain.PropertySort;
import co.inmobiliaria.properties.domain.PropertyType;
import co.inmobiliaria.shared.api.ApiPaths;
import co.inmobiliaria.shared.api.PageResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

/** Catálogo público de inmuebles (sin autenticación). La administración de inmuebles llega en la Fase 2, con roles. */
@RestController
@RequestMapping(ApiPaths.V1 + "/properties")
@Tag(name = "Inmuebles", description = "Catálogo público")
public class PropertyController {

    private final PropertyQueryService service;

    public PropertyController(PropertyQueryService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "Buscar inmuebles", description = "Filtros opcionales, orden y paginación. Oculta vendidos y arrendados.")
    @ApiResponse(responseCode = "200", description = "Página de resultados")
    @ApiResponse(responseCode = "422", description = "Algún filtro tiene un valor no válido")
    public PageResponse<PropertyResponse> search(
            @RequestParam(name = "operation", required = false) OperationType operation,
            @RequestParam(name = "property_type", required = false) PropertyType type,
            @RequestParam(name = "commune", required = false) Commune commune,
            @RequestParam(name = "min_price", required = false) @PositiveOrZero Long minPrice,
            @RequestParam(name = "max_price", required = false) @PositiveOrZero Long maxPrice,
            @RequestParam(name = "min_bedrooms", required = false) @Min(0) @Max(20) Integer minBedrooms,
            @RequestParam(name = "min_bathrooms", required = false) @Min(0) @Max(20) Integer minBathrooms,
            @RequestParam(name = "q", required = false) @Size(max = 100) String query,
            @RequestParam(name = "sort_by", defaultValue = "recent") PropertySort sort,
            @RequestParam(name = "page", defaultValue = "1") @Min(1) int page,
            @RequestParam(name = "page_size", defaultValue = "" + PropertySearchCriteria.DEFAULT_PAGE_SIZE) @Min(1) int pageSize) {
        return service.search(new PropertySearchCriteria(
                operation, type, commune, minPrice, maxPrice, minBedrooms, minBathrooms, query, sort, page, pageSize));
    }

    @GetMapping("/featured")
    @Operation(summary = "Inmuebles destacados disponibles")
    public List<PropertyResponse> featured(
            @RequestParam(name = "limit", defaultValue = "6") @Min(1) @Max(12) int limit) {
        return service.featured(limit);
    }

    @GetMapping("/by-slug/{slug}")
    @Operation(summary = "Ficha de un inmueble por su slug")
    @ApiResponse(responseCode = "404", description = "No existe")
    public PropertyResponse bySlug(@PathVariable("slug") @Size(max = 120) String slug) {
        return service.getBySlug(slug);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Ficha de un inmueble por su id")
    @ApiResponse(responseCode = "404", description = "No existe")
    public PropertyResponse byId(@PathVariable("id") @Size(max = 64) String id) {
        return service.getById(id);
    }
}
