import { computed, CSSProperties } from 'vue';

import { IProps } from './P_0_C_14_inside_Obj';



export function useLinkStyles(props: IProps) {

  const linkStyle = computed((): CSSProperties => {

    const style: CSSProperties = {

      display: 'inline-flex',

      alignItems: 'center',

      justifyContent: 'center',

      padding: '0',

      fontSize: '14px',

      fontWeight: '500',

      verticalAlign: 'middle',

      color: 'grey', // Default color

      textDecoration: props.underline === 'always' ? 'underline' : 'none',

      cursor: props.disabled ? 'not-allowed' : 'pointer',

    };



    if (props.type) {

        // In a real app, you would have predefined colors for types

        const typeColors = {

            primary: '#409EFF',

            success: '#67C23A',

            warning: '#E6A23C',

            danger: '#F56C6C',

            info: '#909399'

        };

        style.color = typeColors[props.type] || 'grey';

    }



    if(props.disabled) {

        style.opacity = 0.6;

    }



    return style;

  });



  return { linkStyle };

}



export function useLinkClasses(props: IProps) {

    const linkClasses = computed(() => {

        const classes = ['p-0-c-14-link'];

        if (props.underline === 'hover') {

            classes.push('underline-hover');

        }

        if (props.disabled) {

            classes.push('is-disabled');

        }

        if (props.type) {

            classes.push(`link--${props.type}`);

        }

        return classes;

    });



    return { linkClasses };

}