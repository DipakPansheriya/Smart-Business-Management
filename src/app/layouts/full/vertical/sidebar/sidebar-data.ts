import { NavItem } from './nav-item/nav-item';

export const navItems: NavItem[] = [
  {
    navCap: 'Overview',
  },
  {
    displayName: 'My Subscription',
    iconName: 'user',
    route: '/master/my-profile',
  },
  {
    navCap: 'Account',
  },
  {
    displayName: 'Product',
    iconName: 'report-money',
    route: '/master/product',
  },
  // {
  //   displayName: 'Shock',
  //   iconName: 'calculator',
  //   route: '/master/shock',
  // },
  {
    displayName: 'Chalan',
    iconName: 'truck-delivery',
    route: '/master/order',
  },
  {
    displayName: 'Chalan List',
    iconName: 'list-check',
    route: '/master/chalanlist',
  },
  {
    displayName: 'Invoice Generation',
    iconName: 'receipt',
    route: '/master/invoice',
  },
  {
    displayName: 'Invoice List',
    iconName: 'file-text',
    route: '/master/invoicelist',
  },
  {
    navCap: 'Master',
  },
  {
    displayName: 'Party Master',
    iconName: 'users',
    route: '/master/partymaster',
  },
  {
    displayName: 'Firm Master',
    iconName: 'books',
    route: '/master/firmmaster',
  },
];
