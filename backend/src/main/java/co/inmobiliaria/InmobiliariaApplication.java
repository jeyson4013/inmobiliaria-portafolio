package co.inmobiliaria;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * API de la plataforma inmobiliaria.
 *
 * <p>Monolito modular: cada paquete de primer nivel ({@code properties}, {@code leads}, {@code users}, ...) es un
 * módulo de dominio. Un módulo no usa los repositorios ni las entidades de otro: se comunica por su servicio público.
 */
@SpringBootApplication
public class InmobiliariaApplication {

    public static void main(String[] args) {
        SpringApplication.run(InmobiliariaApplication.class, args);
    }
}
