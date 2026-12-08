package co.inmobiliaria.properties.infrastructure;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import co.inmobiliaria.properties.domain.Property;
import co.inmobiliaria.properties.domain.PropertyStatus;
import org.springframework.data.domain.Limit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface PropertyRepository extends JpaRepository<Property, UUID>, JpaSpecificationExecutor<Property> {

    Optional<Property> findBySlug(String slug);

    List<Property> findByFeaturedTrueAndStatusOrderByPublishedAtDescIdAsc(PropertyStatus status, Limit limit);
}
