import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NgTranslateModule } from '@gjax/ng-translate';
import { FileUploadModule } from '@iplab/ngx-file-upload';
import { FileUploaderComponent } from './file-uploader.component';

@NgModule({
  imports: [
    CommonModule,
    DragDropModule,
    FileUploadModule,
    NgTranslateModule
  ],
  declarations: [FileUploaderComponent],
  providers: [],
  exports: [FileUploaderComponent]
})
export class FileUploaderModule { }
