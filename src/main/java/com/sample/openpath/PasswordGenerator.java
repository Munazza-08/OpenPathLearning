package com.sample.openpath;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordGenerator {

    public static void main(String[] args) {

        BCryptPasswordEncoder encoder =
                new BCryptPasswordEncoder();

        String contributorPassword = "Contributor@123";
        String reviewerPassword = "Reviewer@123";

        System.out.println("Contributor Hash: "
                + encoder.encode(contributorPassword));

        System.out.println("Reviewer Hash: "
                + encoder.encode(reviewerPassword));
    }
}