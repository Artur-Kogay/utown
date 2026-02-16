import { useLocation } from 'react-router';

export const useActiveLink = (basePath: string) => {
    const location = useLocation()

    const normalizedBase = basePath.endsWith('/') ? basePath : basePath + '/';
    const normalizedLocation = location.pathname.endsWith('/') ? location.pathname : location.pathname + '/';
    return normalizedLocation === normalizedBase || normalizedLocation.startsWith(normalizedBase);
}