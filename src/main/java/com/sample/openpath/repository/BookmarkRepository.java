
package com.sample.openpath.repository;

import com.sample.openpath.model.Bookmark;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookmarkRepository
        extends JpaRepository<Bookmark, Long> {

    List<Bookmark> findByUserUserId(Long userId);

    Optional<Bookmark> findByUserUserIdAndResourceResourceId(
            Long userId, Long resourceId);

    boolean existsByUserUserIdAndResourceResourceId(
            Long userId, Long resourceId);

    void deleteByUserUserIdAndResourceResourceId(
            Long userId, Long resourceId);
    long countByUserUserId(Long userId);
}
