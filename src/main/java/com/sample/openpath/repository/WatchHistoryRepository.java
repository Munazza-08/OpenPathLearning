
package com.sample.openpath.repository;

import com.sample.openpath.model.WatchHistory;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface WatchHistoryRepository
        extends JpaRepository<WatchHistory, Long> {

    List<WatchHistory> findByUserUserId(Long userId);

    Optional<WatchHistory> findByUserUserIdAndResourceResourceId(
            Long userId, Long resourceId);

    List<WatchHistory> findByUserUserIdAndCompletedFalse(
            Long userId);
    long countByUserUserId(Long userId);

    List<WatchHistory> findTop5ByUserUserIdOrderByLastAccessedAtDesc(
            Long userId
    );
}
