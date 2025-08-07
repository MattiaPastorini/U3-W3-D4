import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

const Job = ({ data }) => (
  <Card className="mb-3 shadow-sm">
    <Card.Body>
      <Card.Title>
        <a
          href={data.url}
          target="_blank"
          rel="noreferrer"
          className="text-decoration-none"
        >
          {data.title}
        </a>
      </Card.Title>
      <Card.Subtitle className="mb-2 text-muted">
        <Link to={`/${data.company_name}`}>{data.company_name}</Link>
      </Card.Subtitle>
      <Button
        variant="outline-primary"
        size="sm"
        as={Link}
        to={`/${data.company_name}`}
      >
        Altri lavori da questa azienda
      </Button>
    </Card.Body>
  </Card>
);

export default Job;
