import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconSvg } from '../icon-svg/icon-svg';
import { ISidebarSection } from '../../interfaces/sidebar';
import { UserCard } from '../user-card/user-card';

@Component({
  imports: [RouterLink, RouterLinkActive, IconSvg, UserCard],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected readonly sectionPages: ISidebarSection[] = [
    { label: 'Applications', path: '/Applications', icon: 'applications' },
    { label: 'Board view', path: '/Board-view', icon: 'board' },
  ];
}
