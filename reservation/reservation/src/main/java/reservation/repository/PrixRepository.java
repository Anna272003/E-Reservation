package reservation.repository;

import reservation.model.Prix;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PrixRepository extends JpaRepository<Prix, Long> {}