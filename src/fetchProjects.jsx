import { createClient } from 'contentful';
import { useState, useEffect } from 'react';

const client = createClient({
  space: '4a9fwmfrtnfp',
  accessToken: 'Uo46gYNfJY8BgsHpVI6ooodWJH2TI1IpV8kfw8fWsn8',
  environment: 'master'
});

export const useFetchProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const getData = async () => {
    try {
      const response = await client.getEntries({
        content_type: 'projects'
      });
      const projects = response.items.map(item => {
        const { title, url, image } = item.fields;
        const id = item.sys.id;
        const img = image?.fields?.file?.url;
        return { title, url, id, img };
      });
      setProjects(projects);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching projects:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { projects, loading };
};
