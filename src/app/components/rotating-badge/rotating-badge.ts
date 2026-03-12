import { NgFor, NgIf } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-rotating-badge',
  imports: [NgFor, NgIf],
  templateUrl: './rotating-badge.html',
  styleUrl: './rotating-badge.css',
})
export class RotatingBadge {
  @Input() text = '';
  @Input() showIcon = false;
  @Input() iconSrc?: string;
  @Input() className = 'fixed top-4 right-4 md:top-8 md:right-8';

  @Output() badgeClick = new EventEmitter<void>();

  getTextRepetitions(text: string) {
    const baseRepetitions = 5;
    const textLength = text.length;

    if (textLength <= 4) return 8;
    if (textLength <= 6) return 6;
    return baseRepetitions;
  }

  get repetitions() {
    return this.getTextRepetitions(this.text);
  }

  get offsetIncrement() {
    return 100 / this.repetitions;
  }

  onClick() {
    this.badgeClick.emit();
  }
}
