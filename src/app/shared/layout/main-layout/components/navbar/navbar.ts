import { Component, model } from '@angular/core';
import { AppIcon } from '../../../../components/icon/icon';
import { UserMenu } from '../user-menu/user-menu';

@Component({
  selector: 'app-navbar',
  imports: [AppIcon, UserMenu],
  templateUrl: './navbar.html',
  host: { class: 'contents' },
})
export class Navbar {
  readonly collapsed = model(false);
}
