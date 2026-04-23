import { Component, input } from '@angular/core'
import { Prompt } from '../prompt.model'
import { ButtonModule } from 'primeng/button'
import { TagModule } from 'primeng/tag'
import { CardModule } from 'primeng/card'
import { TextareaModule } from 'primeng/textarea'
import { RouterLink } from '@angular/router'

@Component({
  selector: 'app-prompt-card',
  imports: [ButtonModule, TagModule, CardModule, TextareaModule, RouterLink],
  templateUrl: './prompt-card.html',
  styleUrl: './prompt-card.scss',
  standalone: true,
})
export class PromptCard {
  prompt = input.required<Prompt>()

  copyToClipboard() {
    void navigator.clipboard.writeText(this.prompt().content)
  }
}
