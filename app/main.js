// Nusantara Data — hash router: one route per section, nav highlight on each.
// Routes: '' (Beranda), penduduk, ekonomi, kesehatan, pendidikan, provinsi, sumber.
import {
  renderOverview, renderPopulation, renderEconomy,
  renderHealth, renderEducation, renderProvinces, renderSources,
} from './views.js';

const ROUTES = {
  '': renderOverview,
  penduduk: renderPopulation,
  ekonomi: renderEconomy,
  kesehatan: renderHealth,
  pendidikan: renderEducation,
  provinsi: renderProvinces,
  sumber: renderSources,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(ROUTES, hash) ? hash : '';
}

function render() {
  const route = currentRoute();
  ROUTES[route]();
  document.querySelectorAll('.mainnav a').forEach(a => {
    a.classList.toggle('active', (a.dataset.route || '') === route);
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
