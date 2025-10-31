import type { Schema, Struct } from '@strapi/strapi';

export interface ContentAiFeature extends Struct.ComponentSchema {
  collectionName: 'components_content_ai_features';
  info: {
    displayName: 'AI Feature';
  };
  attributes: {
    icon: Schema.Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    title: Schema.Attribute.String;
  };
}

export interface ContentSolutionItem extends Struct.ComponentSchema {
  collectionName: 'components_content_solution_items';
  info: {
    displayName: 'Solution Item';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    title: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'content.ai-feature': ContentAiFeature;
      'content.solution-item': ContentSolutionItem;
    }
  }
}
