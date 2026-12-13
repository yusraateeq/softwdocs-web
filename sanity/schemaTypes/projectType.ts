import {CaseIcon} from '@sanity/icons/Case'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const projectType = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: CaseIcon,
  groups: [
    {name: 'overview', title: 'Overview', default: true},
    {name: 'media', title: 'Media'},
    {name: 'delivery', title: 'Delivery'},
    {name: 'settings', title: 'Settings'},
  ],
  fields: [
    defineField({
      name: 'name',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'industry',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'summary',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required().max(160),
    }),
    defineField({
      name: 'description',
      type: 'text',
      rows: 4,
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live project URL',
      type: 'url',
      group: 'overview',
      description:
        'Public website for the shipped project. The homepage "Explore Project" button opens this in a new tab. Leave empty to open the case study page instead.',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover image',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'videoSource',
      title: 'Video source',
      type: 'string',
      group: 'media',
      options: {
        list: [
          {title: 'Upload a video file', value: 'upload'},
          {title: 'External video link', value: 'link'},
        ],
        layout: 'radio',
      },
      initialValue: 'upload',
    }),
    defineField({
      name: 'videoFile',
      title: 'Video upload',
      type: 'file',
      group: 'media',
      options: {accept: 'video/*'},
      description:
        'Upload an MP4/WebM clip. For long production videos, a streaming link (YouTube, Vimeo, Mux) is recommended instead.',
      hidden: ({ parent }) => parent?.videoSource === 'link',
    }),
    defineField({
      name: 'videoUrl',
      title: 'External video URL',
      type: 'url',
      group: 'media',
      description:
        'YouTube/Vimeo link or a direct MP4/WebM URL. Video is streamed from your host instead of being stored in Sanity.',
      hidden: ({ parent }) => parent?.videoSource !== 'link',
      validation: (rule) => rule.uri({scheme: ['http', 'https']}),
    }),
    defineField({
      name: 'videoPoster',
      title: 'Video poster',
      type: 'image',
      group: 'media',
      options: {hotspot: true},
      hidden: ({ parent }) => !parent?.videoFile && !parent?.videoUrl,
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'scope',
      title: 'Delivered scope',
      type: 'array',
      group: 'delivery',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'technologies',
      title: 'Capabilities & technologies',
      type: 'array',
      group: 'delivery',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'previewVariant',
      title: 'Showcase artwork',
      type: 'string',
      group: 'settings',
      options: {
        list: [
          {title: 'Industrial', value: 'industrial'},
          {title: 'CRM', value: 'crm'},
          {title: 'Security', value: 'security'},
        ],
        layout: 'radio',
      },
      initialValue: 'industrial',
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'settings',
      initialValue: true,
      description: 'Show this project in the homepage carousel.',
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      group: 'settings',
      initialValue: 0,
    }),
    defineField({
      name: 'legacyId',
      title: 'Legacy ID',
      type: 'string',
      group: 'settings',
      readOnly: true,
      hidden: ({ value }) => value === undefined,
      description: 'Original static data id, kept only for migration traceability.',
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrder',
      by: [{field: 'order', direction: 'asc'}],
    },
  ],
  preview: {
    select: {title: 'name', subtitle: 'industry', media: 'coverImage'},
  },
})
