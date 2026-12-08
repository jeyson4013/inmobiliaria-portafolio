package co.inmobiliaria.leads.application;

import java.time.Instant;
import java.util.UUID;

/** Respuesta de {@code POST /api/v1/leads}: {@code { id, created_at }}. No devuelve datos personales. */
public record LeadCreatedResponse(UUID id, Instant createdAt) {
}
