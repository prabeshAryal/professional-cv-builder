import React from 'react'

export default function ProjectDisplay({ projectActivity }) {

    return (
      <>
        <h3>{projectActivity.title}</h3>
          <a
          href={
            projectActivity.url ?
              projectActivity.url.startsWith("http://") ||
                projectActivity.url.startsWith("https://")
                ? projectActivity.url
                : `https://${projectActivity.url}`
              : 'https://prabe.sh'
            }
            target="_blank"
            style={{ textDecoration: "none" }}
          >
            🔗
          </a>{" "}
        <p>{projectActivity.description}</p>
      </>
    );
}