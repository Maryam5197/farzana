import React from "react";

const HomePage = () => {
  return (
    <div style={{ padding: "60px", fontFamily: "Georgia, serif", lineHeight: "1.9" }}>
      <h1 style={{ fontSize: "42px", color: "#2c3e50" }}>🎖️ Welcome to Army Public School</h1>

      <img
        src="/army-school.jpg"
        alt="Army School Campus"
        width={400}
        style={{
          marginTop: "25px",
          borderRadius: "15px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
        }}
      />

      {/* Introduction */}
      <section style={{ marginTop: "35px" }}>
        <h2 style={{ color: "#34495e" }}>🏫 About Us</h2>
        <p style={{ fontSize: "18px" }}>
          Army Public School (APS) is a premier institution dedicated to 
          academic excellence, discipline, and character building. 
          Established to provide quality education to the children of 
          armed forces personnel and civilians, APS has a legacy of 
          producing leaders, scholars, and responsible citizens.
        </p>
      </section>

      {/* Academics */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#34495e" }}>📚 Academics</h2>
        <ul style={{ fontSize: "17px" }}>
          <li>Primary Section – Building strong foundations in literacy and numeracy</li>
          <li>Middle Section – Developing critical thinking and creativity</li>
          <li>Secondary Section – Preparing students for board exams and future careers</li>
          <li>Advanced Programs – STEM, Computer Science, and Leadership Training</li>
        </ul>
      </section>

      {/* Training & Discipline */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#34495e" }}>🎯 Training & Discipline</h2>
        <p style={{ fontSize: "18px" }}>
          At APS, discipline is the cornerstone of our education system. 
          Students are trained to be punctual, respectful, and responsible. 
          Morning assemblies, physical training, and leadership workshops 
          instill confidence and teamwork in every child.
        </p>
      </section>

      {/* Campus Life */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#34495e" }}>🎉 Campus Life</h2>
        <p style={{ fontSize: "18px" }}>
          Life at APS is dynamic and engaging. Beyond classrooms, 
          students participate in cultural events, debates, sports, 
          and science fairs that build confidence and holistic growth.
        </p>
        <ul style={{ fontSize: "17px", marginTop: "10px" }}>
          <li>Sports: Football, Cricket, Athletics, and Martial Arts</li>
          <li>Clubs: Science Club, Debating Society, Arts & Drama</li>
          <li>Events: Independence Day, Defence Day, and Annual Prize Distribution</li>
        </ul>
      </section>

      {/* Vision */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#34495e" }}>🌍 Our Vision</h2>
        <p style={{ fontSize: "18px" }}>
          To nurture disciplined, educated, and responsible individuals 
          who contribute positively to society and uphold the values of 
          integrity, courage, and service to the nation.
        </p>
      </section>

      {/* Call to Action */}
      <section style={{ marginTop: "40px" }}>
        <h2 style={{ color: "#34495e" }}>🚀 Join Army Public School</h2>
        <p style={{ fontSize: "18px" }}>
          Be a part of an institution where academics meet discipline. 
          At APS, we don’t just educate students — we prepare future 
          leaders of tomorrow.
        </p>
      </section>
    </div>
  );
};

export default HomePage;
