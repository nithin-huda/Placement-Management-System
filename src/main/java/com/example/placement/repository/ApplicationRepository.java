package com.example.placement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.placement.entity.Application;

public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByUsn(String usn);

    List<Application> findByStatus(String status);

}