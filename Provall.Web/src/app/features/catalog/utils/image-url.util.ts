import { environment } from '../../../../environments/environment';

export function getCatalogImageUrl(imagePath: string): string {
  const apiOrigin = environment.apiUrl.replace(/\/api\/?$/, '');
  const normalizedPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  return `${apiOrigin}/${normalizedPath}`;
}
