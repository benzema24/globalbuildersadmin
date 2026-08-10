import 'server-only';
import { NextRequest, NextResponse } from 'next/server';
import {
  clearLoginAttempts,
  consumeLoginAttempt,
  requireAdmin,
} from './auth';
import { commandBus, queryBus } from './cqrs/handlers';
import {
  CreateInquiryCommand,
  CreateProjectCommand,
  CreateServiceCommand,
  DeleteAssetCommand,
  DeleteProjectCommand,
  DeleteServiceCommand,
  GetAssetsQuery,
  GetInquiriesQuery,
  GetPageQuery,
  GetPagesQuery,
  GetProjectQuery,
  GetProjectsQuery,
  GetServiceQuery,
  GetServicesQuery,
  GetSettingsQuery,
  GetSiteQuery,
  LoginCommand,
  UpdateInquiryStatusCommand,
  UpdatePageCommand,
  UpdateProjectCommand,
  UpdateServiceCommand,
  UpdateSettingsCommand,
  UploadAssetCommand,
} from './cqrs/messages';
import { AppError, BadRequestError, NotFoundError } from './errors';
import {
  inquirySchema,
  inquiryStatusSchema,
  loginSchema,
  pageUpdateSchema,
  projectSchema,
  projectUpdateSchema,
  serviceSchema,
  serviceUpdateSchema,
  settingsUpdateSchema,
  validate,
} from './validation';

function response(value: unknown, status = 200) {
  return NextResponse.json(value, { status });
}

async function body(request: NextRequest) {
  try {
    return await request.json();
  } catch {
    throw new BadRequestError('The request body must be valid JSON.');
  }
}

function errorResponse(error: unknown) {
  if (error instanceof AppError) {
    return response(
      {
        statusCode: error.status,
        error: error.name.replace(/Error$/, ''),
        message: error.details?.length ? error.details : error.message,
      },
      error.status,
    );
  }
  console.error('Unhandled CMS API error', error);
  return response(
    {
      statusCode: 500,
      error: 'InternalServerError',
      message: 'The CMS could not complete this request.',
    },
    500,
  );
}

function is(method: string, request: NextRequest, path: string[], expected: string) {
  return request.method === method && path.join('/') === expected;
}

export async function handleApiRequest(
  request: NextRequest,
  path: string[],
) {
  try {
    if (is('GET', request, path, 'health')) {
      return response({ status: 'ok', service: 'global-builders-next' });
    }

    if (is('GET', request, path, 'docs')) {
      return response({
        openapi: '3.1.0',
        info: {
          title: 'Global Builders Next.js CMS API',
          version: '2.0.0',
        },
        routes: [
          'POST /api/auth/login',
          'POST /api/auth/logout',
          'GET /api/auth/me',
          'GET /api/public/site',
          'GET /api/public/projects/:slug?',
          'GET /api/public/services/:slug?',
          'GET /api/public/pages/:slug',
          'GET|POST /api/admin/projects',
          'GET|PATCH|DELETE /api/admin/projects/:id',
          'GET|POST /api/admin/services',
          'GET|PATCH|DELETE /api/admin/services/:id',
          'GET|POST /api/admin/assets',
          'DELETE /api/admin/assets/:id',
        ],
      });
    }

    if (is('POST', request, path, 'auth/login')) {
      const input = validate(loginSchema, await body(request));
      consumeLoginAttempt(request, input.email);
      const result = await commandBus.execute(
        new LoginCommand(input.email, input.password),
      );
      clearLoginAttempts(request, input.email);
      const loginResponse = response({ user: result.principal });
      loginResponse.cookies.set('gb_admin', result.token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 8 * 60 * 60,
        path: '/',
      });
      return loginResponse;
    }

    if (is('POST', request, path, 'auth/logout')) {
      const logoutResponse = new NextResponse(null, { status: 204 });
      logoutResponse.cookies.set('gb_admin', '', {
        expires: new Date(0),
        path: '/',
      });
      return logoutResponse;
    }

    if (is('GET', request, path, 'auth/me')) {
      return response({ user: await requireAdmin(request) });
    }

    if (is('GET', request, path, 'public/site')) {
      return response(await queryBus.execute(new GetSiteQuery()));
    }
    if (is('GET', request, path, 'public/settings')) {
      return response(await queryBus.execute(new GetSettingsQuery()));
    }
    if (is('GET', request, path, 'public/projects')) {
      return response(await queryBus.execute(new GetProjectsQuery(true)));
    }
    if (
      request.method === 'GET' &&
      path[0] === 'public' &&
      path[1] === 'projects' &&
      path.length === 3
    ) {
      return response(
        await queryBus.execute(new GetProjectQuery(path[2], true)),
      );
    }
    if (is('GET', request, path, 'public/services')) {
      return response(await queryBus.execute(new GetServicesQuery(true)));
    }
    if (
      request.method === 'GET' &&
      path[0] === 'public' &&
      path[1] === 'services' &&
      path.length === 3
    ) {
      return response(
        await queryBus.execute(new GetServiceQuery(path[2], true)),
      );
    }
    if (
      request.method === 'GET' &&
      path[0] === 'public' &&
      path[1] === 'pages' &&
      path.length === 3
    ) {
      return response(await queryBus.execute(new GetPageQuery(path[2], true)));
    }
    if (is('POST', request, path, 'inquiries')) {
      const input = validate(inquirySchema, await body(request));
      return response(
        await commandBus.execute(new CreateInquiryCommand(input)),
        201,
      );
    }

    if (path[0] !== 'admin') throw new NotFoundError('API route not found.');
    await requireAdmin(request);

    if (is('GET', request, path, 'admin/projects')) {
      return response(await queryBus.execute(new GetProjectsQuery(false)));
    }
    if (is('POST', request, path, 'admin/projects')) {
      const input = validate(projectSchema, await body(request));
      return response(
        await commandBus.execute(new CreateProjectCommand(input)),
        201,
      );
    }
    if (path[1] === 'projects' && path.length === 3) {
      if (request.method === 'GET') {
        return response(
          await queryBus.execute(new GetProjectQuery(path[2], false)),
        );
      }
      if (request.method === 'PATCH') {
        const input = validate(projectUpdateSchema, await body(request));
        return response(
          await commandBus.execute(new UpdateProjectCommand(path[2], input)),
        );
      }
      if (request.method === 'DELETE') {
        await commandBus.execute(new DeleteProjectCommand(path[2]));
        return new NextResponse(null, { status: 204 });
      }
    }

    if (is('GET', request, path, 'admin/services')) {
      return response(await queryBus.execute(new GetServicesQuery(false)));
    }
    if (is('POST', request, path, 'admin/services')) {
      const input = validate(serviceSchema, await body(request));
      return response(
        await commandBus.execute(new CreateServiceCommand(input)),
        201,
      );
    }
    if (path[1] === 'services' && path.length === 3) {
      if (request.method === 'GET') {
        return response(
          await queryBus.execute(new GetServiceQuery(path[2], false)),
        );
      }
      if (request.method === 'PATCH') {
        const input = validate(serviceUpdateSchema, await body(request));
        return response(
          await commandBus.execute(new UpdateServiceCommand(path[2], input)),
        );
      }
      if (request.method === 'DELETE') {
        await commandBus.execute(new DeleteServiceCommand(path[2]));
        return new NextResponse(null, { status: 204 });
      }
    }

    if (is('GET', request, path, 'admin/pages')) {
      return response(await queryBus.execute(new GetPagesQuery(false)));
    }
    if (path[1] === 'pages' && path.length === 3) {
      if (request.method === 'GET') {
        return response(
          await queryBus.execute(new GetPageQuery(path[2], false)),
        );
      }
      if (request.method === 'PATCH') {
        const input = validate(pageUpdateSchema, await body(request));
        return response(
          await commandBus.execute(new UpdatePageCommand(path[2], input)),
        );
      }
    }

    if (is('GET', request, path, 'admin/settings')) {
      return response(await queryBus.execute(new GetSettingsQuery()));
    }
    if (is('PATCH', request, path, 'admin/settings')) {
      const input = validate(settingsUpdateSchema, await body(request));
      return response(
        await commandBus.execute(new UpdateSettingsCommand(input)),
      );
    }

    if (is('GET', request, path, 'admin/assets')) {
      return response(await queryBus.execute(new GetAssetsQuery()));
    }
    if (is('POST', request, path, 'admin/assets')) {
      const form = await request.formData();
      const file = form.get('file');
      if (!(file instanceof File)) {
        throw new BadRequestError('Choose an image or PDF to upload.');
      }
      if (file.size > 10 * 1024 * 1024) {
        throw new BadRequestError('Uploads must be 10 MB or smaller.');
      }
      const altTextValue = form.get('altText');
      return response(
        await commandBus.execute(
          new UploadAssetCommand({
            originalName: file.name,
            mimeType: file.type,
            size: file.size,
            buffer: Buffer.from(await file.arrayBuffer()),
            altText: typeof altTextValue === 'string' ? altTextValue : '',
          }),
        ),
        201,
      );
    }
    if (
      request.method === 'DELETE' &&
      path[1] === 'assets' &&
      path.length === 3
    ) {
      await commandBus.execute(new DeleteAssetCommand(path[2]));
      return new NextResponse(null, { status: 204 });
    }

    if (is('GET', request, path, 'admin/inquiries')) {
      return response(await queryBus.execute(new GetInquiriesQuery()));
    }
    if (
      request.method === 'PATCH' &&
      path[1] === 'inquiries' &&
      path[3] === 'status' &&
      path.length === 4
    ) {
      const input = validate(inquiryStatusSchema, await body(request));
      return response(
        await commandBus.execute(
          new UpdateInquiryStatusCommand(path[2], input.status),
        ),
      );
    }

    throw new NotFoundError('API route not found.');
  } catch (error) {
    return errorResponse(error);
  }
}
