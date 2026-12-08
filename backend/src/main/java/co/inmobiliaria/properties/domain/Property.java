package co.inmobiliaria.properties.domain;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;

/**
 * Inmueble publicado. Las reglas de valores válidos (estrato 1–6, comunas, precios ≥ 0) también están como
 * {@code CHECK} en {@code V1__esquema_inicial.sql}. Los enums se guardan por su código con convertidores autoaplicados.
 */
@Entity
@Table(name = "properties")
public class Property {

    @Id
    private UUID id;

    @Column(nullable = false, length = 120)
    private String slug;

    @Column(nullable = false, length = 120)
    private String title;

    @Column(nullable = false, length = 4000)
    private String description;

    @Column(nullable = false, length = 20)
    private OperationType operation;

    @Column(name = "property_type", nullable = false, length = 20)
    private PropertyType type;

    @Column(nullable = false, length = 20)
    private PropertyStatus status;

    @Column(name = "price_cop", nullable = false)
    private Long priceCop;

    @Column(name = "admin_fee_cop")
    private Long adminFeeCop;

    @Column(name = "area_m2", nullable = false, precision = 8, scale = 2)
    private BigDecimal areaM2;

    @Column(nullable = false)
    private Integer bedrooms;

    @Column(nullable = false)
    private Integer bathrooms;

    @Column(name = "parking_spots", nullable = false)
    private Integer parkingSpots;

    @Column(nullable = false)
    private Integer stratum;

    private Integer floor;

    @Column(name = "year_built")
    private Integer yearBuilt;

    @Column(nullable = false, length = 80)
    private String neighborhood;

    @Column(nullable = false, length = 40)
    private Commune commune;

    @Column(length = 160)
    private String address;

    @Column(nullable = false, precision = 9, scale = 6)
    private BigDecimal latitude;

    @Column(nullable = false, precision = 9, scale = 6)
    private BigDecimal longitude;

    @Column(name = "is_featured", nullable = false)
    private boolean featured;

    @Column(name = "published_at", nullable = false)
    private Instant publishedAt;

    @ElementCollection
    @CollectionTable(name = "property_images", joinColumns = @JoinColumn(name = "property_id"))
    @OrderColumn(name = "position")
    private List<PropertyImage> images = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "property_amenities", joinColumns = @JoinColumn(name = "property_id"))
    @OrderColumn(name = "position")
    @Column(name = "amenity", nullable = false, length = 30)
    private List<Amenity> amenities = new ArrayList<>();

    protected Property() {
        // requerido por JPA
    }

    public UUID getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public OperationType getOperation() {
        return operation;
    }

    public PropertyType getType() {
        return type;
    }

    public PropertyStatus getStatus() {
        return status;
    }

    public Long getPriceCop() {
        return priceCop;
    }

    public Long getAdminFeeCop() {
        return adminFeeCop;
    }

    public BigDecimal getAreaM2() {
        return areaM2;
    }

    public Integer getBedrooms() {
        return bedrooms;
    }

    public Integer getBathrooms() {
        return bathrooms;
    }

    public Integer getParkingSpots() {
        return parkingSpots;
    }

    public Integer getStratum() {
        return stratum;
    }

    public Integer getFloor() {
        return floor;
    }

    public Integer getYearBuilt() {
        return yearBuilt;
    }

    public String getNeighborhood() {
        return neighborhood;
    }

    public Commune getCommune() {
        return commune;
    }

    public String getAddress() {
        return address;
    }

    public BigDecimal getLatitude() {
        return latitude;
    }

    public BigDecimal getLongitude() {
        return longitude;
    }

    public boolean isFeatured() {
        return featured;
    }

    public Instant getPublishedAt() {
        return publishedAt;
    }

    public List<PropertyImage> getImages() {
        return List.copyOf(images);
    }

    public List<Amenity> getAmenities() {
        return List.copyOf(amenities);
    }
}
