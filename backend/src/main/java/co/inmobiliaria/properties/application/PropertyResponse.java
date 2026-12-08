package co.inmobiliaria.properties.application;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

import co.inmobiliaria.properties.domain.Amenity;
import co.inmobiliaria.properties.domain.Commune;
import co.inmobiliaria.properties.domain.OperationType;
import co.inmobiliaria.properties.domain.Property;
import co.inmobiliaria.properties.domain.PropertyStatus;
import co.inmobiliaria.properties.domain.PropertyType;

/**
 * Inmueble tal como lo espera el frontend ({@code frontend/src/services/properties/property.dto.ts}).
 * Se serializa en snake_case ({@code price_cop}, {@code is_featured}); los campos opcionales van como {@code null},
 * nunca se omiten, porque el esquema zod del frontend los exige presentes.
 */
public record PropertyResponse(
        UUID id,
        String slug,
        String title,
        String description,
        OperationType operation,
        PropertyType propertyType,
        PropertyStatus status,
        long priceCop,
        Long adminFeeCop,
        BigDecimal areaM2,
        int bedrooms,
        int bathrooms,
        int parkingSpots,
        int stratum,
        Integer floor,
        Integer yearBuilt,
        List<Amenity> amenities,
        List<ImageResponse> images,
        String neighborhood,
        Commune commune,
        String address,
        BigDecimal latitude,
        BigDecimal longitude,
        boolean isFeatured,
        Instant publishedAt) {

    public record ImageResponse(String url, String alt) {
    }

    public static PropertyResponse from(Property p) {
        return new PropertyResponse(
                p.getId(),
                p.getSlug(),
                p.getTitle(),
                p.getDescription(),
                p.getOperation(),
                p.getType(),
                p.getStatus(),
                p.getPriceCop(),
                p.getAdminFeeCop(),
                p.getAreaM2(),
                p.getBedrooms(),
                p.getBathrooms(),
                p.getParkingSpots(),
                p.getStratum(),
                p.getFloor(),
                p.getYearBuilt(),
                p.getAmenities(),
                p.getImages().stream().map(img -> new ImageResponse(img.getUrl(), img.getAlt())).toList(),
                p.getNeighborhood(),
                p.getCommune(),
                p.getAddress(),
                p.getLatitude(),
                p.getLongitude(),
                p.isFeatured(),
                p.getPublishedAt());
    }
}
