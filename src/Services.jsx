import React from "react";
import { MdBrush } from "react-icons/md";
import { FaAws, FaCode, FaPenNib } from "react-icons/fa";

export default function Services() {
  return (
    <section className="service-section">
      <h2>What I do<span>.</span></h2>
      <div className="services-grid">
        <div className="service-card" data-aos="flip-left">
          <FaCode className="service-icon" aria-hidden="true" />
          <h3>Web Development</h3>
          <p>
            Building fast, responsive, and accessible web interfaces using modern frontend technologies.
          </p>
          <ul className="skills-list">
            <li>React Development</li>
            <li>HTML / CSS / JavaScript</li>
            <li>Responsive Design</li>
            <li>Landing pages</li>
            <li>Cloud-Native & DevOps Technologies: Kubernetes and Docker</li>
          </ul>
        </div>

        <div className="service-card" data-aos="flip-left">
          <FaPenNib className="service-icon" aria-hidden="true" />
          <h3>Technical Writing</h3>
          <p>Creating documentation that helps developers understand APIs, software workflows, and cloud-native tools.</p>
          <ul className="skills-list">
            <li>API and developer documentation</li>
            <li>Tutorials and how-to guides</li>
            <li>Open-source documentation contributions</li>
          </ul>
        </div>

        <div className="service-card" data-aos="flip-left">
          <FaAws className="service-icon" aria-hidden="true" />
          <h3>AWS Cloud Development</h3>
          <p>
            Building and deploying web applications and serverless APIs on Amazon Web Services.
          </p>
          <ul className="skills-list">
            <li>Serverless APIs with AWS Lambda and Amazon API Gateway</li>
            <li>Data and file storage with Amazon DynamoDB and Amazon S3</li>
            <li>User authentication with Amazon Cognito</li>
            <li>Web app deployment with AWS Amplify</li>
          </ul>
        </div>

        <div className="service-card" data-aos="flip-left">
          <MdBrush className="service-icon" aria-hidden="true" />
          <h3>Graphic Design</h3>
          <p>
            Creating strong visual identities and marketing materials that communicate brand stories
            clearly and beautifully.
          </p>
          <ul className="skills-list">
            <li>Brand Identity</li>
            <li>Logo design</li>
            <li>Label and flyer designs</li>
            <li>Photo editing</li>
            <li>Vector tracing</li>
            <li>Print & Digital assets</li>
            <li>NFT digital art</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
