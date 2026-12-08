package co.inmobiliaria.leads.infrastructure;

import java.util.UUID;

import co.inmobiliaria.leads.domain.Lead;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LeadRepository extends JpaRepository<Lead, UUID> {
}
