package co.inmobiliaria.users.infrastructure;

import java.util.Optional;
import java.util.UUID;

import co.inmobiliaria.users.domain.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, UUID> {

    Optional<User> findByEmail(String email);
}
