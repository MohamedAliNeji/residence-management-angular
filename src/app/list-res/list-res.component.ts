import { Component, OnInit } from '@angular/core';
import { ResidenceService } from '../Services/residence.service';
import { Residence } from '../models/residence.model';

@Component({
  selector: 'app-list-res',
  templateUrl: './list-res.component.html',
  styleUrls: ['./list-res.component.css']
})
export class ListResComponent implements OnInit {

  residences: Residence[] = [];
  search: string = '';

  constructor(private residenceService: ResidenceService) { }

  ngOnInit(): void {
    this.loadResidences();
  }

  loadResidences() {
    this.residenceService.getAll().subscribe(data => {
      this.residences = data;
    });
  }

  searchByName(): Residence[] {
    return this.residences.filter(r =>
      r.name.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  deleteResidence(id: number) {
    if (confirm('Delete this residence?')) {
      this.residenceService.delete(id).subscribe(() => {
        this.loadResidences();
      });
    }
  }
}
