CREATE TABLE IF NOT EXISTS companies(
    id SERIAL PRIMARY KEY,
    company_name VARCHAR(30) NOT NULL,
    domains VARCHAR(20) NOT NULL,
    vacancies INT NOT NULL CHECK (vacancies >=0 ),
    status VARCHAR(20) DEFAULT 'FILLED' CHECK ( status IN ('FILLED', 'PENDING'))
);

CREATE TABLE IF NOT EXISTS roles(
    id SERIAL PRIMARY KEY,
    domain_name VARCHAR(30) NOT NULL,
    available_vacancies INT NOT NULL CHECK(available_vacancies >=0)
);

CREATE TABLE IF NOT EXISTS applications(
    id SERIAL PRIMARY KEY,
    roles_id INT NOT NULL REFERENCES roles(id),
    companies_id INT NOT NULL REFERENCES companies(id),
    candidate_name VARCHAR(30) NOT NULL,
    qualification TEXT NOT NULL,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- job application tracker
-- companies, job roles, applications

