import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, Output, inject } from '@angular/core';
import { ModalService } from '@gdf/ng-base/services/modal.service';
import { firstValueFrom } from 'rxjs';


@Component({
  selector: 'app-grid-detail-wrapper',
  templateUrl: './grid-detail-wrapper.component.html',
  styles: [':host  {display:block; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false
})
export class GridDetailWrapperComponent implements AfterViewInit {

  private elemRef = inject(ElementRef);

  ngAfterViewInit(): void {
    this.elemRef?.nativeElement?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  private modal = inject(ModalService);

  @Input({ required: true }) titleCode: string;
  @Input() readOnly = false;
  @Input({ required: true }) token: string;
  @Input({ required: true }) editLink: string | any[];
  @Input() allowDelete = true;

  @Output() delete = new EventEmitter<void>();
  // eslint-disable-next-line @angular-eslint/no-output-native
  @Output() close = new EventEmitter<void>();

  public async deleteClick() {
    if (! await this.confirmDelete()) { return; }
    this.delete.emit();
  }

  private confirmDelete() {
    return firstValueFrom(this.modal.question('msgConfirmDelete', true));
  }

}
