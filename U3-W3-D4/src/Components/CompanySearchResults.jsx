import { useEffect } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import Job from "./Job";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchCompanyJobs } from "../redux/actions/jobsActions";

const CompanySearchResults = () => {
  const { company } = useParams();
  const dispatch = useDispatch();
  const { jobs, loading, error } = useSelector((state) => state.jobsState);

  useEffect(() => {
    dispatch(fetchCompanyJobs(company));
  }, [company, dispatch]);

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} md={8}>
          <h1 className="display-5 text-center mb-4">Jobs at: {company}</h1>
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

export default CompanySearchResults;
