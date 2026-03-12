import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { RotatingBadge } from "../../components/rotating-badge/rotating-badge";

@Component({
  selector: 'app-discover',
  imports: [Navbar, RotatingBadge],
  templateUrl: './discover.html',
  styleUrl: './discover.css',
})
export class Discover {
  scrollToEvents() {
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
  }
}
