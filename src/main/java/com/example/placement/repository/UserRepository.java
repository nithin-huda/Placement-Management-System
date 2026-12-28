package com.example.placement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.placement.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsernameAndPassword(
            String username,
            String password);

    Optional<User> findByUsernameAndPasswordAndRole(
            String username,
            String password,
            String role);

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

}