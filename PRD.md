# Product Requirements Document (PRD)

## Product Name

OMS Monitoring Dashboard

## Version

1.0

## Author

Product Team

## Last Updated

June 2026

---

# 1. Executive Summary

OMS Monitoring Dashboard adalah aplikasi monitoring berbasis web yang dirancang untuk memberikan visibilitas real-time terhadap aktivitas operasional yang berjalan pada sistem Order Management System (OMS). Platform ini membantu tim operasional, manajemen, dan stakeholder bisnis dalam memonitor performa transaksi, mendeteksi anomali, melakukan analisis data, serta memastikan SLA operasional terpenuhi.

Aplikasi akan berfungsi sebagai centralized operational monitoring platform yang menggabungkan data transaksi, log aktivitas, performa sistem, dan analytics dalam satu dashboard terpadu.

---

# 2. Problem Statement

Saat ini tim operasional menghadapi beberapa tantangan:

* Sulit memonitor status order secara real-time.
* Data tersebar di berbagai sistem.
* Keterlambatan identifikasi incident atau failure.
* Tidak adanya dashboard SLA monitoring yang terpusat.
* Sulit melakukan analisis performa operasional harian.
* Reporting masih dilakukan secara manual.

Diperlukan sebuah platform monitoring yang mampu memberikan visibility end-to-end terhadap seluruh proses OMS.

---

# 3. Goals

## Business Goals

* Meningkatkan operational visibility.
* Mengurangi waktu deteksi incident.
* Mempermudah monitoring SLA.
* Menyediakan reporting otomatis.
* Mendukung pengambilan keputusan berbasis data.

## User Goals

* Melihat status order secara real-time.
* Mengidentifikasi order yang gagal.
* Melacak bottleneck operasional.
* Memantau KPI dan SLA.
* Menghasilkan laporan dengan cepat.

---

# 4. Target Users

## Operations Team

Tugas:

* Monitoring transaksi harian
* Menangani incident
* Memastikan SLA terpenuhi

## Customer Support

Tugas:

* Tracking status order customer
* Investigasi issue order

## Management

Tugas:

* Melihat KPI
* Melihat trend bisnis
* Monitoring performa operasional

## IT Support

Tugas:

* Monitoring system health
* Monitoring integration issue

---

# 5. Functional Requirements

## 5.1 Authentication & Authorization

### Features

* Login
* Logout
* SSO Integration (optional)
* Role Based Access Control (RBAC)

### Roles

#### Admin

* Full access

#### Operations

* Monitoring
* Reporting

#### Support

* View access
* Search order

#### Management

* Dashboard access
* Analytics access

---

## 5.2 Executive Dashboard

### Objective

Memberikan ringkasan kondisi OMS secara real-time.

### Widgets

#### Order Summary

Menampilkan:

* Total Orders
* Success Orders
* Failed Orders
* Pending Orders
* Cancelled Orders

#### SLA Summary

Menampilkan:

* SLA Achievement
* SLA Breach
* Average Processing Time

#### Revenue Summary

Menampilkan:

* Daily Revenue
* Monthly Revenue
* Transaction Value

#### Operational Health

Menampilkan:

* API Status
* Queue Status
* Database Status

---

## 5.3 Real-Time Order Monitoring

### Features

#### Order Table

Kolom:

* Order ID
* Customer ID
* Product
* Order Date
* Status
* Processing Time
* Channel
* Last Updated

#### Filters

* Date Range
* Status
* Channel
* Customer ID
* Order ID

#### Search

* Global Search

#### Sorting

* Status
* Created Date
* Processing Time

---

## 5.4 Order Detail Page

### Features

#### General Information

* Order ID
* Customer Information
* Product Information
* Payment Information

#### Timeline Tracking

Menampilkan:

* Order Created
* Payment Received
* Validation
* Fulfillment
* Completed

#### Activity Log

Menampilkan histori aktivitas order.

---

## 5.5 Incident Monitoring

### Features

#### Failed Orders Dashboard

Menampilkan:

* Failed Orders List
* Error Category
* Retry Status

#### Error Analytics

Kategori:

* Validation Error
* Payment Error
* Integration Error
* System Error

#### Incident Escalation

Status:

* Open
* In Progress
* Resolved

---

## 5.6 SLA Monitoring

### Metrics

#### Processing SLA

Target:

* < 5 menit

#### Fulfillment SLA

Target:

* < 30 menit

#### Success Rate

Target:

* > 99%

### Dashboard

Menampilkan:

* SLA Achievement %
* Breach Count
* Trend Analysis

---

## 5.7 Analytics Module

### Operational Analytics

Menampilkan:

* Orders per Hour
* Orders per Day
* Orders per Month

### Trend Analysis

Menampilkan:

* Volume Trend
* Revenue Trend
* Failure Trend

### Top Insights

Menampilkan:

* Top Products
* Top Channels
* Peak Hours

---

## 5.8 Notification Center

### Trigger Conditions

#### Critical

* API Down
* Queue Backlog
* Order Failure Spike

#### Warning

* SLA Near Breach
* Processing Delay

### Channels

* Email
* Slack
* Microsoft Teams
* Telegram

---

## 5.9 Reporting Module

### Reports

#### Daily Operational Report

#### Weekly Report

#### Monthly Report

#### Incident Report

### Export Formats

* PDF
* Excel
* CSV

---

## 5.10 Audit Log

### Tracking

Mencatat:

* Login Activity
* Configuration Changes
* User Actions
* Incident Resolution

---

# 6. Non-Functional Requirements

## Performance

* Dashboard load < 3 seconds
* API response < 500 ms
* Support 10.000 concurrent orders

## Availability

* 99.9% uptime

## Security

* JWT Authentication
* Role-Based Access
* Audit Logging
* HTTPS Encryption

## Scalability

* Horizontal scaling
* Microservice compatible

---

# 7. Suggested Technology Stack

## Frontend

* React.js
* Next.js
* TypeScript
* Material UI / Ant Design
* Recharts / Apache ECharts

## Backend

* Node.js
* NestJS

## Database

* PostgreSQL

## Cache

* Redis

## Queue

* RabbitMQ / Kafka

## Monitoring

* Grafana
* Prometheus

## Infrastructure

* Docker
* Kubernetes
* AWS

---

# 8. Key Performance Indicators (KPIs)

## Operational KPIs

* Order Success Rate
* Average Processing Time
* SLA Achievement Rate
* Incident Resolution Time

## Business KPIs

* Revenue Processed
* Order Volume
* Customer Satisfaction

## System KPIs

* API Availability
* Queue Health
* Database Health

---

# 9. Future Enhancements

### Phase 2

* AI Anomaly Detection
* Predictive Failure Monitoring
* Root Cause Analysis

### Phase 3

* AI Copilot for Operations
* Natural Language Query Dashboard
* Automated Incident Resolution

---

# 10. Success Criteria

Project dianggap sukses apabila:

* SLA monitoring tersedia secara real-time.
* Waktu deteksi incident berkurang minimal 70%.
* Reporting otomatis menggantikan proses manual.
* Tim operasional dapat memonitor seluruh order dalam satu dashboard.
* Availability dashboard mencapai 99.9%.
