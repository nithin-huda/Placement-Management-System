package com.example.placement.service;

import java.util.List;
import com.example.placement.entity.Certificate;

public interface CertificateService {

    Certificate saveCertificate(Certificate certificate);

    List<Certificate> getAllCertificates();

    Certificate getCertificateById(Long id);

    Certificate updateCertificate(Long id, Certificate certificate);

    void deleteCertificate(Long id);
}