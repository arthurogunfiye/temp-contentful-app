import { useFetchProjects } from '../fetchProjects';

const Projects = () => {
  const { projects, loading } = useFetchProjects();

  console.log(loading, projects);

  if (loading) {
    return (
      <section className='projects'>
        <h2>Loading...</h2>
      </section>
    );
  }

  if (projects.length < 1) {
    return <h2>No projects to display</h2>;
  }

  return (
    <section className='projects'>
      <div className='title'>
        <h2>Projects</h2>
        <div className='title-underline'></div>
      </div>
      <div className='projects-center'>
        {projects.map(project => {
          const { id, title, url, img } = project;
          return (
            <a
              key={id}
              href={url}
              target='_blank'
              rel='noreferrer'
              className='project'
            >
              <img src={`https:${img}`} alt={title} className='img' />
              <h5>{title}</h5>
            </a>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
