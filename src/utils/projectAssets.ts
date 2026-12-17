import collabCanvasImg from '../assets/images/project_collab_canvas_1797427278958.jpg';
import archiveXImg from '../assets/images/project_archive_x_1797427279896.jpg';
import electroFlowImg from '../assets/images/project_electro_flow_1797427279520.jpg';
import dataSageImg from '../assets/images/project_data_sage_1797427281087.jpg';
import uniGuideImg from '../assets/images/project_uniguide_1797428558502.jpg';
import cipherTextImg from '../assets/images/project_ciphertext_1797428559811.jpg';
import liveLingoImg from '../assets/images/project_livelingo_1797428560986.jpg';
import finWiseImg from '../assets/images/project_finwise_1797428560733.jpg';
import { PROJECTS as STATIC_PROJECTS } from '../constants';

export const BUNDLED_IMAGE_MAP: Record<string, string> = {
  collabcanvas: collabCanvasImg,
  archivex: archiveXImg,
  electroflow: electroFlowImg,
  datasage: dataSageImg,
  uniguide: uniGuideImg,
  ciphertext: cipherTextImg,
  livelingo: liveLingoImg,
  finwise: finWiseImg,
  '/src/assets/images/project_collab_canvas_1797427278958.jpg': collabCanvasImg,
  '/src/assets/images/project_archive_x_1797427279896.jpg': archiveXImg,
  '/src/assets/images/project_electro_flow_1797427279520.jpg': electroFlowImg,
  '/src/assets/images/project_data_sage_1797427281087.jpg': dataSageImg,
  '/src/assets/images/project_uniguide_1797428558502.jpg': uniGuideImg,
  '/src/assets/images/project_ciphertext_1797428559811.jpg': cipherTextImg,
  '/src/assets/images/project_livelingo_1797428560986.jpg': liveLingoImg,
  '/src/assets/images/project_finwise_1797428560733.jpg': finWiseImg,
};

export function getProjectSlug(project: any): string {
  if (project?.slug) return String(project.slug).toLowerCase();
  if (project?.title) {
    return String(project.title)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }
  return String(project?._id || project?.id || 'project');
}

export function resolveProjectImage(project: any, overrideUrl?: string): string {
  if (overrideUrl && BUNDLED_IMAGE_MAP[overrideUrl]) {
    return BUNDLED_IMAGE_MAP[overrideUrl];
  }
  if (overrideUrl) return overrideUrl;

  const titleKey = (project?.title || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  if (BUNDLED_IMAGE_MAP[titleKey]) return BUNDLED_IMAGE_MAP[titleKey];
  if (project?.image && BUNDLED_IMAGE_MAP[project.image]) {
    return BUNDLED_IMAGE_MAP[project.image];
  }
  return project?.image || '';
}

export function enrichProjectWithDefaults(project: any): any {
  if (!project) return project;
  const slugKey = getProjectSlug(project).replace(/[^a-z0-9]/g, '');
  const fallback = STATIC_PROJECTS.find(
    (p) =>
      p.slug?.replace(/[^a-z0-9]/g, '') === slugKey ||
      p.title.toLowerCase().replace(/[^a-z0-9]/g, '') === slugKey
  );
  if (!fallback) return project;

  return {
    ...fallback,
    ...project,
    slug: project.slug || fallback.slug,
    subtitle: project.subtitle || fallback.subtitle,
    problemStatement: project.problemStatement || fallback.problemStatement,
    solutionOverview: project.solutionOverview || fallback.solutionOverview,
    architectureDiagram: project.architectureDiagram || fallback.architectureDiagram,
    highlights: Array.isArray(project.highlights) && project.highlights.length > 0 ? project.highlights : fallback.highlights,
    techDetails: Array.isArray(project.techDetails) && project.techDetails.length > 0 ? project.techDetails : fallback.techDetails,
    screenshots: Array.isArray(project.screenshots) && project.screenshots.length > 0 ? project.screenshots : fallback.screenshots,
    github: project.github || fallback.github,
    link: project.link || fallback.link,
  };
}
