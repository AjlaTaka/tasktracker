using { cuid, managed } from '@sap/cds/common';
namespace tasktracker;

entity Projects : cuid, managed {
  name        : String(100);
  description : String(500);
  tasks       : Composition of many Tasks on tasks.project = $self;
}

entity Tasks : cuid, managed {
  title    : String(100);
  status   : String(20) default 'Open';
  dueDate  : Date;
  project  : Association to Projects;
  assignee : Association to Assignees;
}

entity Assignees : cuid, managed {
  name  : String(100);
  email : String(100);
  tasks : Association to many Tasks on tasks.assignee = $self;
}