
package com.sample.openpath.repository;

import com.sample.openpath.model.Review;
import com.sample.openpath.enums.ReviewAction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReviewRepository
        extends JpaRepository<Review, Long> {

    List<Review> findByResourceResourceId(Long resourceId);

    List<Review> findByReviewerUserId(Long reviewerId);

    List<Review> findByAction(ReviewAction action);

    List<Review> findByReviewerUserIdOrderByReviewedAtDesc(
            Long reviewerId);
}
