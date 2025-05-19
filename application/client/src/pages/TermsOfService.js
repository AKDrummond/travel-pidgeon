/**************************************************************
 * Class::  csc648-848-05 Spring 2025
 * Name:: Alexander Drummond
 *
 * Student IDs:: 921780909
 * GitHub-Name:: AKDrummond 
 * Project:: TravelPigeon
 *
 * File:: TermsOfService.js
 *
 * Description:: The TermsOfService Page used to inform users of the terms
 *  and they agree to when using are service.
 * 
 **************************************************************/
import React from "react";
import "./TermsOfService.css";

const TermsOfService = () => {
  return (
    <div className="tos-container">
      <main className="tos-content">
        <h1>Terms of Service</h1>

        <section>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using TravelPigeon, you agree to be bound by these
            Terms of Service and our Privacy Policy. If you do not agree, please
            do not use the site.
          </p>
        </section>

        <section>
          <h2>2. User Conduct</h2>
          <p>
            You agree not to use TravelPigeon for any unlawful, harmful, or
            disruptive purposes. Posting inappropriate content or attempting to
            disrupt the platform may result in account suspension.
          </p>
        </section>

        <section>
          <h2>3. Account Responsibility</h2>
          <p>
            You are responsible for maintaining the confidentiality of your
            login credentials and any activity that occurs under your account.
          </p>
        </section>

        <section>
          <h2>4. Content Ownership</h2>
          <p>
            You retain ownership of the content you post, but you grant
            TravelPigeon a license to display and distribute that content as
            part of the service.
          </p>
        </section>

        <section>
          <h2>5. Termination</h2>
          <p>
            We reserve the right to suspend or terminate access to our services
            for users who violate these terms or engage in harmful behavior.
          </p>
        </section>

        <section>
          <h2>6. Changes to Terms</h2>
          <p>
            We may update these Terms of Service from time to time. Continued
            use of the platform indicates acceptance of the revised terms.
          </p>
        </section>
      </main>
    </div>
  );
};

export default TermsOfService;
