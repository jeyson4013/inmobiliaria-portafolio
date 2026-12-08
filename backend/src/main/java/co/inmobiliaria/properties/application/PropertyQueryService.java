package co.inmobiliaria.properties.application;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import co.inmobiliaria.properties.domain.Property;
import co.inmobiliaria.properties.domain.PropertyStatus;
import co.inmobiliaria.properties.infrastructure.PropertyRepository;
import co.inmobiliaria.properties.infrastructure.PropertySpecifications;
import co.inmobiliaria.shared.api.NotFoundException;
import co.inmobiliaria.shared.api.PageResponse;
import org.springframework.data.domain.Limit;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Consultas públicas de inmuebles. Es la puerta de entrada del módulo para los demás módulos
 * (por ejemplo, {@code leads} pregunta aquí si un inmueble existe, sin tocar el repositorio).
 */
@Service
@Transactional(readOnly = true)
public class PropertyQueryService {

    private static final String NOT_FOUND = "No encontramos ese inmueble.";

    private final PropertyRepository repository;

    public PropertyQueryService(PropertyRepository repository) {
        this.repository = repository;
    }

    /**
     * Catálogo público: oculta vendidos y arrendados. {@code page_size} se limita a 1–50 y una página mayor a la
     * última devuelve la última (mismo comportamiento que el mock del frontend).
     */
    public PageResponse<PropertyResponse> search(PropertySearchCriteria criteria) {
        int pageSize = Math.clamp(criteria.pageSize(), 1, PropertySearchCriteria.MAX_PAGE_SIZE);
        int page = Math.max(criteria.page(), 1);
        Specification<Property> spec = PropertySpecifications.publicCatalog(criteria);

        Page<Property> result = repository.findAll(spec, PageRequest.of(page - 1, pageSize, criteria.sort().toSort()));
        int totalPages = Math.max(result.getTotalPages(), 1);
        if (page > totalPages) {
            page = totalPages;
            result = repository.findAll(spec, PageRequest.of(page - 1, pageSize, criteria.sort().toSort()));
        }
        List<PropertyResponse> items = result.getContent().stream().map(PropertyResponse::from).toList();
        return new PageResponse<>(items, result.getTotalElements(), page, pageSize);
    }

    /** Ficha por id. Un id con formato inválido se trata como inexistente (404), sin revelar detalles. */
    public PropertyResponse getById(String id) {
        return parseUuid(id)
                .flatMap(repository::findById)
                .map(PropertyResponse::from)
                .orElseThrow(() -> new NotFoundException(NOT_FOUND));
    }

    public PropertyResponse getBySlug(String slug) {
        return repository.findBySlug(slug)
                .map(PropertyResponse::from)
                .orElseThrow(() -> new NotFoundException(NOT_FOUND));
    }

    /** Destacados disponibles, del más reciente al más antiguo. */
    public List<PropertyResponse> featured(int limit) {
        return repository.findByFeaturedTrueAndStatusOrderByPublishedAtDescIdAsc(PropertyStatus.DISPONIBLE, Limit.of(limit))
                .stream()
                .map(PropertyResponse::from)
                .toList();
    }

    public boolean exists(UUID id) {
        return repository.existsById(id);
    }

    private static Optional<UUID> parseUuid(String value) {
        try {
            return Optional.of(UUID.fromString(value));
        } catch (IllegalArgumentException e) {
            return Optional.empty();
        }
    }
}
