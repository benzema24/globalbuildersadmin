import type {
  CmsPage,
  CmsProject,
  CmsService,
  CmsSettings,
  SiteData,
} from '@/lib/site-data';
import type { CqrsMessage } from './bus';

export type ProjectWrite = Omit<CmsProject, 'id'>;
export type ServiceWrite = Omit<CmsService, 'id'>;
export type PageWrite = Partial<Omit<CmsPage, 'id' | 'slug' | 'updatedAt'>>;
export type SettingsWrite = Partial<CmsSettings>;

export interface AdminPrincipal {
  sub: string;
  email: string;
  name: string;
}

export interface LoginResult {
  principal: AdminPrincipal;
  token: string;
}

export interface AssetRecord {
  id: string;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  altText: string;
  createdAt: string | Date;
}

export type InquiryStatus = 'NEW' | 'CONTACTED' | 'CLOSED';

export interface InquiryRecord {
  id: string;
  name: string;
  organization: string | null;
  email: string;
  phone: string | null;
  sector: string | null;
  purpose: string | null;
  message: string | null;
  status: InquiryStatus;
  sourcePage: string | null;
  createdAt: string | Date;
}

export type InquiryWrite = Omit<InquiryRecord, 'id' | 'status' | 'createdAt'>;

export interface UploadAssetInput {
  originalName: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
  altText: string;
}

export class LoginCommand implements CqrsMessage<LoginResult> {
  readonly type = 'auth.login';
  declare readonly __result?: LoginResult;
  constructor(
    public readonly email: string,
    public readonly password: string,
  ) {}
}

export class GetSiteQuery implements CqrsMessage<SiteData> {
  readonly type = 'site.get';
  declare readonly __result?: SiteData;
}

export class GetSettingsQuery implements CqrsMessage<CmsSettings> {
  readonly type = 'settings.get';
  declare readonly __result?: CmsSettings;
}

export class UpdateSettingsCommand implements CqrsMessage<CmsSettings> {
  readonly type = 'settings.update';
  declare readonly __result?: CmsSettings;
  constructor(public readonly input: SettingsWrite) {}
}

export class GetPagesQuery implements CqrsMessage<CmsPage[]> {
  readonly type = 'pages.list';
  declare readonly __result?: CmsPage[];
  constructor(public readonly publicOnly = true) {}
}

export class GetPageQuery implements CqrsMessage<CmsPage> {
  readonly type = 'pages.get';
  declare readonly __result?: CmsPage;
  constructor(
    public readonly slug: string,
    public readonly publicOnly = true,
  ) {}
}

export class UpdatePageCommand implements CqrsMessage<CmsPage> {
  readonly type = 'pages.update';
  declare readonly __result?: CmsPage;
  constructor(
    public readonly slug: string,
    public readonly input: PageWrite,
  ) {}
}

export class GetProjectsQuery implements CqrsMessage<CmsProject[]> {
  readonly type = 'projects.list';
  declare readonly __result?: CmsProject[];
  constructor(public readonly publicOnly = true) {}
}

export class GetProjectQuery implements CqrsMessage<CmsProject> {
  readonly type = 'projects.get';
  declare readonly __result?: CmsProject;
  constructor(
    public readonly idOrSlug: string,
    public readonly publicOnly = true,
  ) {}
}

export class CreateProjectCommand implements CqrsMessage<CmsProject> {
  readonly type = 'projects.create';
  declare readonly __result?: CmsProject;
  constructor(public readonly input: ProjectWrite) {}
}

export class UpdateProjectCommand implements CqrsMessage<CmsProject> {
  readonly type = 'projects.update';
  declare readonly __result?: CmsProject;
  constructor(
    public readonly id: string,
    public readonly input: Partial<ProjectWrite>,
  ) {}
}

export class DeleteProjectCommand implements CqrsMessage<void> {
  readonly type = 'projects.delete';
  declare readonly __result?: void;
  constructor(public readonly id: string) {}
}

export class GetServicesQuery implements CqrsMessage<CmsService[]> {
  readonly type = 'services.list';
  declare readonly __result?: CmsService[];
  constructor(public readonly publicOnly = true) {}
}

export class GetServiceQuery implements CqrsMessage<CmsService> {
  readonly type = 'services.get';
  declare readonly __result?: CmsService;
  constructor(
    public readonly idOrSlug: string,
    public readonly publicOnly = true,
  ) {}
}

export class CreateServiceCommand implements CqrsMessage<CmsService> {
  readonly type = 'services.create';
  declare readonly __result?: CmsService;
  constructor(public readonly input: ServiceWrite) {}
}

export class UpdateServiceCommand implements CqrsMessage<CmsService> {
  readonly type = 'services.update';
  declare readonly __result?: CmsService;
  constructor(
    public readonly id: string,
    public readonly input: Partial<ServiceWrite>,
  ) {}
}

export class DeleteServiceCommand implements CqrsMessage<void> {
  readonly type = 'services.delete';
  declare readonly __result?: void;
  constructor(public readonly id: string) {}
}

export class GetAssetsQuery implements CqrsMessage<AssetRecord[]> {
  readonly type = 'assets.list';
  declare readonly __result?: AssetRecord[];
}

export class UploadAssetCommand implements CqrsMessage<AssetRecord> {
  readonly type = 'assets.upload';
  declare readonly __result?: AssetRecord;
  constructor(public readonly input: UploadAssetInput) {}
}

export class DeleteAssetCommand implements CqrsMessage<void> {
  readonly type = 'assets.delete';
  declare readonly __result?: void;
  constructor(public readonly id: string) {}
}

export class CreateInquiryCommand implements CqrsMessage<InquiryRecord> {
  readonly type = 'inquiries.create';
  declare readonly __result?: InquiryRecord;
  constructor(public readonly input: InquiryWrite) {}
}

export class GetInquiriesQuery implements CqrsMessage<InquiryRecord[]> {
  readonly type = 'inquiries.list';
  declare readonly __result?: InquiryRecord[];
}

export class UpdateInquiryStatusCommand
  implements CqrsMessage<InquiryRecord>
{
  readonly type = 'inquiries.updateStatus';
  declare readonly __result?: InquiryRecord;
  constructor(
    public readonly id: string,
    public readonly status: InquiryStatus,
  ) {}
}
