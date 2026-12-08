package co.inmobiliaria.properties.application;

import co.inmobiliaria.properties.domain.Commune;
import co.inmobiliaria.properties.domain.OperationType;
import co.inmobiliaria.properties.domain.PropertySort;
import co.inmobiliaria.properties.domain.PropertyType;

/** Filtros del catálogo. Todos opcionales salvo el orden y la paginación, que tienen valores por defecto. */
public record PropertySearchCriteria(
        OperationType operation,
        PropertyType type,
        Commune commune,
        Long minPrice,
        Long maxPrice,
        Integer minBedrooms,
        Integer minBathrooms,
        String query,
        PropertySort sort,
        int page,
        int pageSize) {

    public static final int DEFAULT_PAGE_SIZE = 12;
    public static final int MAX_PAGE_SIZE = 50;
}
