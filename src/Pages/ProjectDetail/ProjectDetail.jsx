import React from "react";
import { useParams } from "react-router-dom";
import Layout from "../../Components/Layout/Layout";
import SEOHead from "../../Components/SEOHead/SEOHead";
import { projects } from "../../data/projects";
import { useTranslation } from "react-i18next";
import BackLink from "../../Components/BackLink/BackLink";
import Button from "../../Components/Button/Button";
import "./ProjectDetail.css";

const ProjectDetail = () => {
  const { t, i18n } = useTranslation();

  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <Layout>
        <SEOHead
          title={`${t("projects.notFound")} | Irene Alcaine`}
          description={t("projects.notFound")}
          path={`/portfolio/${slug}`}
        />
        <div className="project-detail">
          <h2>{t("projects.notFound")}</h2>
          <BackLink to="/portfolio">{t("projects.backToPortfolio")}</BackLink>
        </div>
      </Layout>
    );
  }

  const projectName = i18n.language === "es" ? project.title.es : project.title.en;
  const projectDescription = i18n.language === "es" ? project.description.es : project.description.en;

  return (
    <Layout>
      <SEOHead
        title={`${projectName} | Irene Alcaine`}
        description={projectDescription}
        path={`/portfolio/${slug}`}
        type="article"
      />
      <div className={`project-detail ${project.color}`}>
        <BackLink to="/portfolio" text={t("projects.backToPortfolio")} />

        <header className="project-detail__header">
          <img
            src={project.logo}
            alt={`${
              i18n.language === "es" ? project.title.es : project.title.en
            } logo`}
            className="project-detail__logo"
          />
          <h1 className="project-detail__title">
            {i18n.language === "es" ? project.title.es : project.title.en}
          </h1>
        </header>

        <img
          src={project.screenshot}
          alt={`${
            i18n.language === "es" ? project.title.es : project.title.en
          } screenshot`}
          className="project-detail__screenshot"
        />

        <p className="project-detail__description">
          {i18n.language === "es"
            ? project.description.es
            : project.description.en}
        </p>

        {project.technologies.length > 0 && (
          <div
            className="project-detail__techs"
            aria-label="Tecnologías utilizadas"
          >
            <p>{t("projects.tech")}</p>
            {project.technologies.map((tech, idx) => (
              <div key={idx} className="project-detail__tech">
                <img
                  src={tech}
                  alt={tech}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                />
              </div>
            ))}
          </div>
        )}

        <div className="project-detail__actions">
          {project.url && (
            <Button href={project.url} target="_blank" variant="primary">
              {t("projects.visitSite")}
            </Button>
          )}
          {project.github && (
            <Button href={project.github} target="_blank" variant="ghost">
              {t("projects.visitRepo")}
            </Button>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default ProjectDetail;
