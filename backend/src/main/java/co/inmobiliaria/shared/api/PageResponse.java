package co.inmobiliaria.shared.api;

import java.util.List;

/**
 * Respuesta paginada del contrato con el frontend: {@code { items, total, page, page_size }}.
 * {@code page} empieza en 1. No se expone el {@code Page} de Spring para no acoplar el contrato a la librería.
 */
public record PageResponse<T>(List<T> items, long total, int page, int pageSize) {
}
