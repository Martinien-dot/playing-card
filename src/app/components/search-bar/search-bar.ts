import { Component, EventEmitter, Input, output, input, Output, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  imports: [FormsModule],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {
  search = model<string>('Initio');
  searchButtonClicked = output({
    alias:'submitSearch'
  });
  searchClick() {
    this.searchButtonClicked.emit();
  }

  
}
