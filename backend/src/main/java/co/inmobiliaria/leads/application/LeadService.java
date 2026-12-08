package co.inmobiliaria.leads.application;

import java.time.Clock;
import java.time.Instant;
import java.util.Locale;
import java.util.Optional;
import java.util.UUID;

import co.inmobiliaria.leads.domain.Lead;
import co.inmobiliaria.leads.infrastructure.LeadRepository;
import co.inmobiliaria.properties.application.PropertyQueryService;
import co.inmobiliaria.shared.api.FieldValidationException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LeadService {

    private static final Logger log = LoggerFactory.getLogger(LeadService.class);

    private final LeadRepository leads;
    private final PropertyQueryService properties;
    private final Clock clock;

    public LeadService(LeadRepository leads, PropertyQueryService properties, Clock clock) {
        this.leads = leads;
        this.properties = properties;
        this.clock = clock;
    }

    /**
     * Registra un lead. Si el honeypot viene lleno se responde éxito sin guardar nada: el bot no se entera.
     * Los datos personales nunca se escriben en los logs; solo el id y el origen.
     */
    @Transactional
    public LeadCreatedResponse create(CreateLeadRequest request) {
        Instant now = clock.instant();
        if (request.website() != null && !request.website().isBlank()) {
            log.info("Lead descartado por honeypot (source={})", request.source().code());
            return new LeadCreatedResponse(UUID.randomUUID(), now);
        }

        String phone = PhoneNormalizer.normalize(request.phone())
                .orElseThrow(() -> new FieldValidationException("phone", "Ingresa un celular colombiano válido (10 dígitos)"));
        UUID propertyId = resolvePropertyId(request.propertyId());
        String message = request.message() == null || request.message().isBlank() ? null : request.message().trim();

        Lead lead = Lead.create(
                request.fullName().trim(),
                phone,
                request.email().trim().toLowerCase(Locale.ROOT),
                message,
                propertyId,
                request.source(),
                now);
        leads.save(lead);
        log.info("Lead creado id={} source={}", lead.getId(), lead.getSource().code());
        return new LeadCreatedResponse(lead.getId(), lead.getCreatedAt());
    }

    /** El inmueble es opcional; si llega, debe existir. */
    private UUID resolvePropertyId(String raw) {
        if (raw == null || raw.isBlank()) {
            return null;
        }
        return parseUuid(raw)
                .filter(properties::exists)
                .orElseThrow(() -> new FieldValidationException("property_id", "Inmueble no válido"));
    }

    private static Optional<UUID> parseUuid(String value) {
        try {
            return Optional.of(UUID.fromString(value.trim()));
        } catch (IllegalArgumentException e) {
            return Optional.empty();
        }
    }
}
