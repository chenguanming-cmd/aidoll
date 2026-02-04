import { computed, ref, ComputedRef, StyleValue } from 'vue';



export interface IButtonProps {

  size?: 'large' | 'default' | 'small';

  type?: 'primary' | 'success' | 'warning' | 'danger' | '';

  plain?: boolean;

  round?: boolean;

  circle?: boolean;

  loading?: boolean;

  disabled?: boolean;

  icon?: string | object;

  color?: string;

  tag?: string | object;

}



export function useButtonClasses(props: IButtonProps) {

    const buttonClasses = computed(() => {

        const classes: string[] = ['custom-button'];

        if (props.type) {

            classes.push(`custom-button--${props.type}`);

        }

        if (props.size) {

            classes.push(`custom-button--${props.size}`);

        }

        if (props.plain) {

            classes.push('is-plain');

        }

        if (props.round) {

            classes.push('is-round');

        }

        if (props.circle) {

            classes.push('is-circle');

        }

        if (props.loading) {

            classes.push('is-loading');

        }

        if (props.disabled) {

            classes.push('is-disabled');

        }

        return classes;

    });

    return { buttonClasses };

}



export function useButtonCustomStyle(color: ComputedRef<string | undefined>): ComputedRef<StyleValue> {

    return computed(() => {

        if (!color.value) return {};

        return {

            '--button-bg-color': color.value,

            '--button-border-color': color.value,

            '--button-text-color': '#ffffff'

        };

    });

}



export function useButton(props: IButtonProps) {

    const { buttonClasses } = useButtonClasses(props);

    const customStyle = useButtonCustomStyle(computed(() => props.color));

    const _disabled = computed(() => props.disabled || props.loading);

    const _tag = computed(() => props.tag || 'button');

    const buttonRef = ref<HTMLButtonElement>();



    return {

        buttonRef,

        buttonClasses,

        customStyle,

        isDisabled: _disabled,

        tag: _tag

    };

}