
package com.sample.openpath.repository;

import com.sample.openpath.model.LearnerPreference;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LearnerPreferenceRepository
        extends JpaRepository<LearnerPreference, Long> {

    Optional<LearnerPreference> findByUserUserId(Long userId);

    boolean existsByUserUserId(Long userId);
}
