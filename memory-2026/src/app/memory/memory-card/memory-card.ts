import { Component, input, signal, computed, output } from '@angular/core';

@Component({
  selector: 'app-memory-card',
  imports: [],
  templateUrl: './memory-card.html',
  styleUrl: './memory-card.css',
})
export class MemoryCard {
  readonly value            = input<string>()
  readonly openColor        = input<string>("lightpink")
  readonly closedColor      = input<string>("lightgreen")
  readonly foundColor       = input<string>("lightblue")
  readonly isImageCard      = input<boolean>(false)
  protected readonly state  = signal("closed")
  flipEvent                 = output<void>()
  
  readonly cardstyle      = computed(() => ({
    '--open-color': this.openColor(),
    '--closed-color': this.closedColor(),
    '--found-color': this.foundColor()
  }));


  constructor(){

  }
  onClick(){
    if (this.state() == "closed") {
      this.flipEvent.emit()
    }
  }

  showOpenCard(){
    if (this.state() != "open") {
      this.state.set("open")
    }
  }
  showClosedCard(){
    if (this.state() != "closed") {
      this.state.set("closed")
    }
  }
  markCardAsFound(){
    if (this.state() != "found") {
      this.state.set("found")
    }
  }
}
export interface CardConfig {
  id         :   number
  openColor  :   string
  closedColor:   string
  foundColor :   string
  value      :   string
  isImage    :   boolean
}