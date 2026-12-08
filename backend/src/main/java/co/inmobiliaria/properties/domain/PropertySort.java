package co.inmobiliaria.properties.domain;

import co.inmobiliaria.shared.domain.CodedEnum;
import org.springframework.data.domain.Sort;

/**
 * Ordenamientos permitidos del catálogo (allowlist): el cliente nunca envía nombres de columna.
 * Cada uno termina en {@code id} para que la paginación sea estable cuando hay empates.
 */
public enum PropertySort implements CodedEnum {
    RECENT("recent", Sort.by(Sort.Order.desc("publishedAt"), Sort.Order.asc("id"))),
    PRICE_ASC("price_asc", Sort.by(Sort.Order.asc("priceCop"), Sort.Order.asc("id"))),
    PRICE_DESC("price_desc", Sort.by(Sort.Order.desc("priceCop"), Sort.Order.asc("id")));

    private final String code;
    private final Sort sort;

    PropertySort(String code, Sort sort) {
        this.code = code;
        this.sort = sort;
    }

    @Override
    public String code() {
        return code;
    }

    public Sort toSort() {
        return sort;
    }
}
