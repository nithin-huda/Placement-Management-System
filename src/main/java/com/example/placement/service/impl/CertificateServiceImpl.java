package com.example.placement.service.impl;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.placement.entity.Certificate;
import com.example.placement.repository.CertificateRepository;
import com.example.placement.service.CertificateService;

@Service
public class CertificateServiceImpl implements CertificateService {

    @Autowired
    private CertificateRepository certificateRepository;

    @Override
    public Certificate saveCertificate(Certificate certificate) {
        return certificateRepository.save(certificate);
    }

    @Override
    public List<Certificate> getAllCertificates() {
        return certificateRepository.findAll();
    }

    @Override
    public Certificate getCertificateById(Long id) {
        return certificateRepository.findById(id).orElse(null);
    }

    @Override
    public Certificate updateCertificate(Long id, Certificate certificate) {

        Certificate existingCertificate = certificateRepository.findById(id).orElse(null);

        if (existingCertificate != null) {

            existingCertificate.setCertificateName(certificate.getCertificateName());
            existingCertificate.setIssuedBy(certificate.getIssuedBy());
            existingCertificate.setIssueDate(certificate.getIssueDate());
            existingCertificate.setExpiryDate(certificate.getExpiryDate());
            existingCertificate.setCertificateNumber(certificate.getCertificateNumber());
            existingCertificate.setStudentName(certificate.getStudentName());
            existingCertificate.setStatus(certificate.getStatus());

            return certificateRepository.save(existingCertificate);
        }

        return null;
    }

    @Override
    public void deleteCertificate(Long id) {
        certificateRepository.deleteById(id);
    }
}