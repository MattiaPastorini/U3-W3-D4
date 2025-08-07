import { useState } from "react";
import { Container, Row, Col, Form, Spinner, Alert } from "react-bootstrap";
import Job from "./Job";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs } from "../redux/actions/jobsActions";

const MainSearch = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const { jobs, loading, error } = useSelector((state) => state.jobsState);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) dispatch(fetchJobs(query));
  };

  return (
    <Container className="py-4">
      <Row className="justify-content-center mb-4">
        <Col xs={12} md={8}>
          <h1 className="display-4 text-center">Remote Job Search</h1>
          <Form onSubmit={handleSubmit} className="d-flex mt-3">
            <Form.Control
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a job (e.g. frontend, node, remote)"
              className="me-2"
            />
            <button className="btn btn-primary" type="submit">
              Search
            </button>
          </Form>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col xs={12} md={8}>
          {loading && <Spinner animation="border" variant="primary" />}
          {error && <Alert variant="danger">Error: {error}</Alert>}
          {jobs.map((job) => (
            <Job key={job._id} data={job} />
          ))}
        </Col>
      </Row>
    </Container>
  );
};

export default MainSearch;
