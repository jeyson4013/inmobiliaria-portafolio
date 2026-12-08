package co.inmobiliaria.properties.infrastructure;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import co.inmobiliaria.properties.application.PropertySearchCriteria;
import co.inmobiliaria.properties.domain.Property;
import co.inmobiliaria.properties.domain.PropertyStatus;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.Expression;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import org.springframework.data.jpa.domain.Specification;

/**
 * Traduce los filtros del catálogo a una consulta parametrizada (Criteria API). Nunca se concatena SQL:
 * todos los valores del usuario viajan como parámetros.
 */
public final class PropertySpecifications {

    private static final char LIKE_ESCAPE = '\\';

    private PropertySpecifications() {
    }

    public static Specification<Property> publicCatalog(PropertySearchCriteria c) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            predicates.add(root.get("status").in(PropertyStatus.PUBLIC_CATALOG));
            if (c.operation() != null) {
                predicates.add(cb.equal(root.get("operation"), c.operation()));
            }
            if (c.type() != null) {
                predicates.add(cb.equal(root.get("type"), c.type()));
            }
            if (c.commune() != null) {
                predicates.add(cb.equal(root.get("commune"), c.commune()));
            }
            if (c.minPrice() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.<Long>get("priceCop"), c.minPrice()));
            }
            if (c.maxPrice() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.<Long>get("priceCop"), c.maxPrice()));
            }
            if (c.minBedrooms() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.<Integer>get("bedrooms"), c.minBedrooms()));
            }
            if (c.minBathrooms() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.<Integer>get("bathrooms"), c.minBathrooms()));
            }
            if (c.query() != null && !c.query().isBlank()) {
                predicates.add(textMatches(root, cb, c.query()));
            }
            return cb.and(predicates.toArray(Predicate[]::new));
        };
    }

    /** Búsqueda libre en título, barrio y comuna, sin distinguir mayúsculas ni tildes ({@code unaccent}). */
    private static Predicate textMatches(Root<Property> root, CriteriaBuilder cb, String rawQuery) {
        String pattern = "%" + escapeLike(normalize(rawQuery)) + "%";
        return cb.or(
                cb.like(unaccentLower(cb, root.<String>get("title")), pattern, LIKE_ESCAPE),
                cb.like(unaccentLower(cb, root.<String>get("neighborhood")), pattern, LIKE_ESCAPE),
                cb.like(unaccentLower(cb, root.get("commune").as(String.class)), pattern, LIKE_ESCAPE));
    }

    private static Expression<String> unaccentLower(CriteriaBuilder cb, Expression<String> column) {
        return cb.function("unaccent", String.class, cb.lower(column));
    }

    /** Minúsculas y sin tildes, igual que {@code unaccent(lower(...))} en PostgreSQL. */
    static String normalize(String text) {
        String withoutAccents = Normalizer.normalize(text.trim(), Normalizer.Form.NFD).replaceAll("\\p{M}", "");
        return withoutAccents.toLowerCase(Locale.ROOT);
    }

    /** Evita que {@code %} o {@code _} escritos por el usuario funcionen como comodines. */
    static String escapeLike(String text) {
        return text.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}
