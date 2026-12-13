const React = require('react');

module.exports = {
  BrowserRouter: ({ children }) => React.createElement('div', null, children),
  MemoryRouter: ({ children }) => React.createElement('div', null, children),
  Routes: ({ children }) => React.createElement('div', null, children),
  Route: ({ element }) => element,
  Link: ({ to, children, ...props }) => React.createElement('a', { href: to, ...props }, children),
  NavLink: ({ to, children, ...props }) => React.createElement('a', { href: to, ...props }, children),
  Navigate: () => null,
  useParams: () => ({ id: '2' }),
  useNavigate: () => jasmine.createSpy('navigate'),
  useSearchParams: () => [new URLSearchParams(), jasmine.createSpy('setSearchParams')]
};
