package co.inmobiliaria.leads.domain;

import java.time.Instant;
import java.util.Objects;
import java.util.UUID;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

/**
 * Interesado que dejó sus datos (Ley 1581: solo lo necesario para contactarlo y con autorización explícita).
 * El inmueble se guarda por id, sin relación JPA: el módulo de leads no depende de las entidades de otro módulo.
 */
@Entity
@Table(name = "leads")
public class Lead {

    @Id
    private UUID id;

    @Column(name = "full_name", nullable = false, length = 80)
    private String fullName;

    @Column(nullable = false, length = 20)
    private String phone;

    @Column(nullable = false, length = 120)
    private String email;

    @Column(length = 1000)
    private String message;

    @Column(name = "property_id")
    private UUID propertyId;

    @Column(nullable = false, length = 30)
    private LeadSource source;

    @Column(name = "consent_accepted", nullable = false)
    private boolean consentAccepted;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "first_contact_at")
    private Instant firstContactAt;

    protected Lead() {
        // requerido por JPA
    }

    private Lead(String fullName, String phone, String email, String message, UUID propertyId, LeadSource source,
            Instant createdAt) {
        this.id = UUID.randomUUID();
        this.fullName = fullName;
        this.phone = phone;
        this.email = email;
        this.message = message;
        this.propertyId = propertyId;
        this.source = source;
        this.consentAccepted = true;
        this.createdAt = createdAt;
    }

    /** Crea un lead con datos ya validados y normalizados. Sin autorización de datos no existe el lead. */
    public static Lead create(String fullName, String phone, String email, String message, UUID propertyId,
            LeadSource source, Instant createdAt) {
        return new Lead(Objects.requireNonNull(fullName), Objects.requireNonNull(phone), Objects.requireNonNull(email),
                message, propertyId, Objects.requireNonNull(source), Objects.requireNonNull(createdAt));
    }

    public UUID getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getPhone() {
        return phone;
    }

    public String getEmail() {
        return email;
    }

    public String getMessage() {
        return message;
    }

    public UUID getPropertyId() {
        return propertyId;
    }

    public LeadSource getSource() {
        return source;
    }

    public boolean isConsentAccepted() {
        return consentAccepted;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getFirstContactAt() {
        return firstContactAt;
    }
}
